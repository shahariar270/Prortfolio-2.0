import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPublicPosts } from '../../../store/slices/postsSlice'
import Skeleton from '@Component/Skeleton'
import ImageFallback from '@Component/ImageFallback'
import { featuredInsightSlugs } from '../content'

const FEATURED_COUNT = 3

// featured slugs first (in their listed order), then everything else in the
// API's order; unknown or missing slugs are simply skipped
const orderPosts = (posts) => {
    const rank = (post) => {
        const index = featuredInsightSlugs.indexOf(post.slug)
        return index === -1 ? featuredInsightSlugs.length : index
    }
    return [...posts].sort((a, b) => rank(a) - rank(b))
}

const formatDate = (iso) =>
    iso
        ? new Date(iso).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
        : ''

export const Blog = () => {
    const dispatch = useDispatch()
    const posts = useSelector((state) => state.posts.publicItems)
    const status = useSelector((state) => state.posts.publicStatus)
    const loaded = useSelector((state) => state.posts.publicLoaded)
    const [showAll, setShowAll] = useState(false)

    useEffect(() => {
        dispatch(fetchPublicPosts())
    }, [dispatch])

    if (!loaded && status !== 'failed') {
        return (
            <section id="sec-blog" className="st-editorial__section st-editorial__blog">
                <p className="st-editorial__eyebrow">Insights</p>
                <h2 className="st-editorial__heading">Ideas, Engineering, and Practical Technology.</h2>
                <p className="st-editorial__intro">
                    I share technical insights, development experiences, and perspectives on software engineering and AI.
                </p>
                <div className="st-editorial__blog-list">
                    {[1, 2, 3].map((item) => (
                        <div className="st-editorial__blog-item st-editorial__skeleton-group" key={item}>
                            <Skeleton width="100%" height="160px" />
                            <Skeleton width="40%" height="1em" />
                            <Skeleton width="80%" height="1.2em" />
                        </div>
                    ))}
                </div>
            </section>
        )
    }

    return (
        <section id="sec-blog" className="st-editorial__section st-editorial__blog">
            <p className="st-editorial__eyebrow">Insights</p>
            <h2 className="st-editorial__heading">Ideas, Engineering, and Practical Technology.</h2>
            <p className="st-editorial__intro">
                I share technical insights, development experiences, and perspectives on software engineering and AI.
            </p>

            {status === 'failed' && <p className="st-editorial__blog-status">Couldn't load posts — try again shortly.</p>}
            {status !== 'failed' && posts.length === 0 && (
                <p className="st-editorial__blog-status">No posts published yet.</p>
            )}

            <div className="st-editorial__blog-list">
                {orderPosts(posts).slice(0, showAll ? undefined : FEATURED_COUNT).map((post) => (
                    <article className="st-editorial__blog-item" key={post._id}>
                        <Link className="st-editorial__blog-row" to={`/blog/${post.slug}`}>
                            {post.image ? (
                                <img src={post.image} alt={post.title} loading="lazy" />
                            ) : (
                                <ImageFallback />
                            )}
                            <div className="st-editorial__blog-meta">
                                <div className="st-editorial__blog-tags">
                                    <span>{post.category}</span>
                                    <small>
                                        {formatDate(post.createdAt)} · {post.read_time}
                                    </small>
                                </div>
                                <h3>{post.title}</h3>
                                {post.excerpt && <p>{post.excerpt}</p>}
                            </div>
                            <span className="st-editorial__see-more">Read post →</span>
                        </Link>
                    </article>
                ))}
            </div>

            {posts.length > FEATURED_COUNT && (
                <button
                    type="button"
                    className="st-editorial__btn st-editorial__btn--ghost st-editorial__blog-more"
                    onClick={() => setShowAll((value) => !value)}
                    aria-expanded={showAll}
                >
                    {showAll ? 'Show fewer insights' : `View All Insights (${posts.length})`}
                </button>
            )}
        </section>
    )
}
